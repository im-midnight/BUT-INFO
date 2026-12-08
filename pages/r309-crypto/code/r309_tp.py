# -*- coding: utf-8 -*-
# R309 Cryptographie et sécurité : le code des TP dans un seul fichier
# (exercices 1 à 9). Lancer : python3 r309_tp.py
import math
import random
import hashlib as hash
from random import randint


# =====================================================================
# EXERCICE 1 : NOMBRES PREMIERS
# ---------------------------------------------------------------------
# est_premier : on teste les diviseurs tant que div*div <= n (donc jusqu'à sqrt(n))
# listePremiers : premiers < n avec est_premier
# crible : crible d'Eratosthène, on barre les multiples de chaque premier
# comparaison : proportion de premiers <= n comparée à 1/ln(n)
# =====================================================================
list_nb_a_tester = [13, 1009, 10007, 100003, 1000003, 10000019, 100000007, 1000000007,
                    10000000019, 100000000003, 1000000000039, 100000000000031]

def est_premier(n: int) -> bool:
    div = 2
    if n == 0 or n == 1:
        return False
    while div * div <= n:
        if n % div == 0:
            return False
        div += 1
    return True

def listePremiers(n: int):
    i = 2
    res = []
    while i < n:
        if est_premier(i):
            res.append(i)
        i += 1
    return res

def crible(n):
    premiers = []
    tab = [True] * (n + 1)
    tab[0], tab[1] = False, False
    for i in range(2, n + 1):
        if tab[i]:
            premiers.append(i)
            multiple = i * i
            while multiple <= n:          # corrigé : "< n" laissait passer 4, 25, 49...
                tab[multiple] = False
                multiple = multiple + i
    return premiers

def comparaison(n: int):
    nbPremiers = crible(n)
    proportionObserve = len(nbPremiers) / n
    proportionTheo = 1 / math.log(n)
    print(f"Pour n = {n}:")
    print(f"Proportion observe : {proportionObserve:.4f}")
    print(f"Proportion theorique : {proportionTheo:.4f}")
    print("-" * 50)


# =====================================================================
# EXERCICE 2 : EUCLIDE ET BÉZOUT
# ---------------------------------------------------------------------
# euclide_etendu(a, b) renvoie (pgcd, u, v) avec a*u + b*v = pgcd
# Si pgcd(a, b) = 1, alors b est inversible modulo a et son inverse est v % a.
# =====================================================================
def euclide_etendu(a: int, b: int):
    r0, r1 = a, b
    u0, u1 = 1, 0
    v0, v1 = 0, 1
    while r1 != 0:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        u0, u1 = u1, u0 - q * u1
        v0, v1 = v1, v0 - q * v1
    return r0, u0, v0


# =====================================================================
# EXERCICE 3 : CONGRUENCES (exercice sur papier, vérifié en Python)
# ---------------------------------------------------------------------
# 3.1 : 7^n + 1 modulo 8 vaut 0 si n est impair, 2 si n est pair
#       (les puissances de 7 modulo 8 alternent : 7, 1, 7, 1...)
# 3.2 : 100 = 9 [13] et les puissances de 9 modulo 13 font le cycle 9, 3, 1
#       1000 = 3*333 + 1 donc 100^1000 = 9^1000 = 9 [13]
# =====================================================================
def reste_7n_plus_1(n):
    return (pow(7, n, 8) + 1) % 8

def cycle_puissances(a, m):
    """Puissances successives de a modulo m jusqu'au retour à 1"""
    res = []
    x = a % m
    while True:
        res.append(x)
        if x == 1:
            return res
        x = (x * a) % m


# =====================================================================
# EXERCICE 4 : CHIFFREMENT AFFINE DANS Z/31Z
# ---------------------------------------------------------------------
# Chiffrement   : y = a*x + b [31]
# Déchiffrement : x = a^-1 * (y - b) [31]
# 31 est premier donc tout a de 1 à 30 est inversible.
# dict_cod = dictionnaire de l'énoncé (minuscules + espace , . ? :)
# dico = version utilisée ici (lettres MAJUSCULES, A=1 ... Z=26 puis [ \ ] ^, ':'=0)
# =====================================================================
dict_cod = {'a':1,'b':2,'c':3,'d':4,'e':5,'f':6,'g':7,'h':8,'i':9,'j':10,'k':11,'l':12,'m':13,
            'n':14,'o':15,'p':16,'q':17,'r':18,'s':19,'t':20,'u':21,'v':22,'w':23,'x':24,
            'y':25,'z':26,' ':27,',':28,'.':29,'?':30,':':0}

# 4.1 dictionnaire + dictionnaire inverse (valeur -> caractère)
dico = {chr(64 + i): i for i in range(1, 31)}
dico[':'] = 0
dico_inverse = {valeur: cle for cle, valeur in dico.items()}

# 4.2
def chiff_affine(mess, a, b):
    res = ""
    for c in mess:
        if c in dico.keys():              # les caractères inconnus sont ignorés
            position = dico[c]
            newIndice = (a * position + b) % 31
            res += dico_inverse[newIndice]
    return res

# 4.3 inverse de a dans Z/31Z par recherche (on teste tous les i)
def inverse_modulaire(a):
    for i in range(31):
        if (a * i) % 31 == 1:
            return i
    return None

def dechiff_affine(mess, a, b):
    res = ""
    inverseA = inverse_modulaire(a)
    for c in mess:
        if c in dico.keys():
            position = dico[c]
            newIndice = (inverseA * (position - b)) % 31
            res += dico_inverse[newIndice]
    return res


# =====================================================================
# EXERCICE 5 : GÉNÉRATEUR ET LOGARITHME DISCRET
# ---------------------------------------------------------------------
# g générateur de (Z/pZ)* : aucune puissance g^k (1 <= k <= p-2) ne vaut 1
# generateur(p) : on tire g au hasard jusqu'à en trouver un
# log_discret(y, g, p) : on cherche x avec g^x = y [p] en testant tous les x
# bsgs : algorithme de Shanks (pas de bébé, pas de géant) -> HORS PROGRAMME
# =====================================================================
def generateur(p):
    while True:
        g = random.randint(2, p - 1)
        est_generateur = True
        k = 1
        while k <= p - 2:
            if pow(g, k, p) == 1:          # pow(g,k,p) plutôt que g**k % p (bien plus rapide)
                est_generateur = False
                break
            k += 1
        if est_generateur:
            return g

def log_discret(y, g, p):
    x = 1                                  # corrigé : partait de 2, ratait le cas y = g
    while x <= p - 1:
        if pow(g, x, p) == y % p:
            return x
        x += 1
    return None

def inverse_modulaire_p(a, p):             # (renommé : même nom que celui de l'ex 4)
    a = a % p
    for i in range(1, p):
        if (a * i) % p == 1:
            return i
    return None

def bsgs(g, y, p):
    s = 1 + math.floor(math.sqrt(p))
    l1 = [pow(g, i, p) for i in range(s)]
    gs = pow(g, s, p)
    gs_inv = inverse_modulaire_p(gs, p)
    l2 = [(y * pow(gs_inv, i, p)) % p for i in range(s)]
    for r0 in range(s):
        if l1[r0] in l2:
            k0 = l2.index(l1[r0])
            return r0 + k0 * s


# =====================================================================
# EXERCICE 6 : RSA   (ex6/rsa_math.py + rsa_cles.py + rsa_encrypt.py + main.py)
# ---------------------------------------------------------------------
# Clés : p, q premiers distincts entre le 26e (101) et le 1000e premier
#        n = p*q, phi = (p-1)(q-1), e premier avec phi, d = e^-1 [phi]
# Chiffrer : c = m^e [n]   Déchiffrer : m = c^d [n]
# Grand nombre : découpé en paquets de 4 chiffres.
# Signature : Bernard chiffre le hash avec sa clé privée d,
#             Alice déchiffre avec la clé publique e et compare au hash.
# =====================================================================

# ---- rsa_math.py ----
def n_premier(n):
    """Renvoie le n-ième nombre premier"""
    i = 2
    nbr = 0
    while nbr < n:
        if est_premier(i):
            nbr += 1
        i += 1
    return i - 1

def chercher_premier(mini: int, maxi: int) -> int:
    """Nombre premier au hasard entre mini et maxi"""
    n = randint(mini, maxi)
    if est_premier(n):
        return n
    i = 1
    while n - i >= mini or n + i <= maxi:
        if n + i <= maxi and est_premier(n + i):
            return n + i
        if n - i >= mini and est_premier(n - i):
            return n - i
        i += 1
    return 0

def sont_premiers(a: int, b: int) -> bool:
    """True si pgcd(a, b) = 1 (Euclide)"""
    while b != 0:
        a, b = b, a % b
    return a == 1

def chercher_premier_avec(n: int, maxi: int) -> int:
    """Nombre au hasard <= maxi premier avec n"""
    x = randint(1, maxi)
    if sont_premiers(x, n):
        return x
    i = 1
    while x - i >= 1 or x + i <= maxi:     # corrigé : "x - i >= n" bloquait la recherche vers le bas
        if x + i <= maxi and sont_premiers(x + i, n):
            return x + i
        if x - i >= 1 and sont_premiers(x - i, n):
            return x - i
        i += 1
    return 0

def inverse_mod_euclide(a: int, b: int):
    """Inverse de a modulo b avec Euclide étendu"""
    r0, r1 = a, b
    u0, u1 = 1, 0
    v0, v1 = 0, 1
    while r1 != 0:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        u0, u1 = u1, u0 - q * u1
        v0, v1 = v1, v0 - q * v1
    if r0 == 1:
        return u0 % b
    return None

# ---- rsa_cles.py ----
def key_creation() -> tuple:
    mini = n_premier(26)                   # 101
    maxi = n_premier(1000)                 # l'énoncé dit bien le 1000e premier (pas 10000)
    p = chercher_premier(mini, maxi)
    q = chercher_premier(mini, maxi)
    while q == p:
        q = chercher_premier(mini, maxi)
    n = p * q
    phi = (p - 1) * (q - 1)
    e = chercher_premier_avec(phi, phi)
    while e <= 1:
        e = chercher_premier_avec(phi, phi)
    d = inverse_mod_euclide(e, phi)
    return (n, e, d)

# ---- rsa_encrypt.py ----
def encryption_int(n, e, m) -> int:
    return pow(m, e, n)

def decryption_int(n, d, c) -> int:
    return pow(c, d, n)

def encryption(n, e, msg) -> list:
    res = []
    s = str(msg)
    while len(s) % 4 != 0:                 # on complète à gauche pour avoir des paquets de 4
        s = "0" + s
    for i in range(0, len(s), 4):
        bloc = int(s[i:i + 4])
        res.append(encryption_int(n, e, bloc))
    return res

def decryption(n, d, msg) -> int:
    res = 0
    for c in msg:
        res = res * 10000 + decryption_int(n, d, c)
    return res

# ---- main.py ----
def signature_bernard():
    n, e, d = key_creation()               # clés de Bernard
    message = "Je déclare etre bien l'auteur de ce texte par lequel je te déclare ma flamme. Bien romantiquement. Bernard"
    message_utf8 = message.encode()
    message_hash = hash.sha256(message_utf8).hexdigest()
    number_message_hash = int(message_hash, 16)

    crypt = encryption(n, d, number_message_hash)   # Bernard signe avec sa clé privée

    hash_decrypte = decryption(n, e, crypt)         # Alice vérifie avec la clé publique
    hash_alice = int(hash.sha256(message.encode()).hexdigest(), 16)
    print("signature bonne :", hash_decrypte == hash_alice)


# =====================================================================
# EXERCICE 7 : CODE DE HAMMING SUR PAPIER (vérifié en Python)
# ---------------------------------------------------------------------
# Positions numérotées à partir de 1, bits de parité aux puissances de 2.
# k = plus petit entier tel que 2^k >= m + k + 1.
# Syndrome = somme (modulo 2, donc XOR) des positions des bits à 1.
# Syndrome 0 : pas d'erreur. Sinon : position du bit faux.
# =====================================================================
def coder_hamming(message):
    m = len(message)
    k = 0
    while 2 ** k < m + k + 1:
        k += 1
    n = m + k
    mot = [0] * (n + 1)                    # mot[1..n], la case 0 ne sert pas
    bits = iter(message)
    for pos in range(1, n + 1):
        if pos & (pos - 1) != 0:           # pas une puissance de 2 : bit du message
            mot[pos] = int(next(bits))
    s = 0
    for pos in range(1, n + 1):
        if mot[pos] == 1:
            s ^= pos
    p = 1
    while p <= n:                          # bit de parité en position p
        mot[p] = 1 if s & p else 0
        p *= 2
    return "".join(str(b) for b in mot[1:])

def syndrome(recu):
    s = 0
    for pos, bit in enumerate(recu, start=1):
        if bit == "1":
            s ^= pos
    return s

def corriger(recu):
    s = syndrome(recu)
    if s == 0:
        return recu
    bits = list(recu)
    bits[s - 1] = "1" if bits[s - 1] == "0" else "0"
    return "".join(bits)


# =====================================================================
# EXERCICE 8 : CODE DE HAMMING
# ---------------------------------------------------------------------
# convert_binaire : bit de poids faible en premier (14 -> [0,1,1,1])
# det_nb_bit_parite(n) : plus petit i avec 2^i - 1 >= n + i
# mat_gen_hamming : matrice (n, m), bits de parité aux positions 1, 2, 4, 8...
# det_nb_bit_parite_recu : nombre de puissances de 2 <= longueur reçue
# mat_cont_hamming : matrice (k, n), colonne i = binaire de i+1
# =====================================================================
def convert_binaire(n):
    if n == 0:
        return [0]
    res = []
    dividende = n
    while dividende != 0:
        reste = dividende % 2
        dividende = dividende // 2
        res.append(reste)
    return res

def complet_convert_binaire(n, f):
    res = convert_binaire(n)
    bits_restant = [0] * (f - len(res))
    return res + bits_restant

def det_nb_bit_parite(n):
    i = 1
    while True:
        valeur = pow(2, i) - 1
        if valeur >= n + i:
            return i
        i += 1

def mat_gen_hamming(message):
    m = len(message)
    k = det_nb_bit_parite(m)
    n = m + k
    matrice_generatrice = [[0 for _ in range(m)] for _ in range(n)]

    # positions des bits de parité (puissances de 2 : 1, 2, 4, 8, ...)
    positions_parite = []
    for i in range(n):
        puissance_deux = 2 ** i
        if puissance_deux < n:
            positions_parite.append(puissance_deux)

    # positions des bits de données
    positions_donnees = []
    for b in range(1, n + 1):
        if b not in positions_parite:
            positions_donnees.append(b)

    # écriture binaire des positions de données
    binaires_chiffres = [complet_convert_binaire(pos_donnee, k + 1) for pos_donnee in positions_donnees]

    # lignes des bits de données (on recopie le bit)
    for index, val in enumerate(positions_donnees):
        ligne_donnee = [0] * m
        ligne_donnee[index] = 1
        matrice_generatrice[val - 1] = ligne_donnee

    # lignes des bits de parité
    for index, _ in enumerate(positions_parite):
        ligne_parite = [0] * m
        for i, bits_binaire in enumerate(binaires_chiffres):
            if bits_binaire[index] == 1:
                ligne_parite[i] = 1
        matrice_generatrice[positions_parite[index] - 1] = ligne_parite

    return matrice_generatrice

def det_nb_bit_parite_recu(mess_recu):
    n = len(mess_recu)
    nbits = 0
    for i in range(n):
        if pow(2, i) <= n:
            nbits += 1
    return nbits

def mat_cont_hamming(mess_recu):
    n = len(mess_recu)
    k = det_nb_bit_parite_recu(mess_recu)
    matrice_controle = [[0 for _ in range(n)] for _ in range(k)]
    for i in range(n):
        valeur = complet_convert_binaire(i + 1, k)
        for j in range(len(valeur)):
            matrice_controle[j][i] = valeur[j]
    return matrice_controle


# =====================================================================
# EXERCICE 9 : PERMUTATIONS (DES) -> HORS PROGRAMME
# ---------------------------------------------------------------------
# Matrice de permutation à partir de la liste des positions.
# =====================================================================
def trans_permut_list_to_array(l):
    liste = l.copy()
    n = len(liste)
    matrice = [[0 for _ in range(n)] for _ in range(n)]
    for index, valeur in enumerate(liste):
        matrice[index][valeur - 1] = 1
    return matrice


# =====================================================================
# TESTS
# =====================================================================
if __name__ == "__main__":
    print("===== Ex 1")
    print(listePremiers(30), crible(30))
    for n in list_nb_a_tester[:6]:         # les plus grands prennent trop de temps
        print(f"{n} est premier ? : {est_premier(n)}")
    comparaison(10 ** 6)                   # crible sur 10^14 = impossible en mémoire

    print("\n===== Ex 2")
    d, u, v = euclide_etendu(3315, 154)
    print(f"PGCD = {d}, u = {u}, v = {v}")              # PGCD = 1, u = -19, v = 409
    print("inverse de 154 modulo 3315 :", v % 3315)     # 409

    print("\n===== Ex 3")
    print([reste_7n_plus_1(n) for n in range(1, 9)])    # 0 si n impair, 2 si n pair
    print(cycle_puissances(100, 13), pow(100, 1000, 13))  # [9, 3, 1] puis 9

    print("\n===== Ex 4")
    assert dechiff_affine(chiff_affine("ABCD", 2, 1), 2, 1) == "ABCD"
    c = chiff_affine("BONJOUR", 7, 12)
    print(c, "->", dechiff_affine(c, 7, 12))

    print("\n===== Ex 5")
    g = generateur(11)
    print("générateur de 11 :", g)
    print("log_discret(8,7,11) :", log_discret(8, 7, 11))   # 7^9 = 8 [11]
    print("bsgs(3,11,43) :", bsgs(3, 11, 43))

    print("\n===== Ex 6")
    n, e, d = key_creation()
    print("(n,e,d) :", (n, e, d))
    print(decryption(n, d, encryption(n, e, 123456789012345)))
    signature_bernard()

    print("\n===== Ex 7")
    print(coder_hamming("0110110010"))                  # 10011101110010
    print(syndrome("1011001000"), corriger("1011001000"))  # 1 0011001000

    print("\n===== Ex 8")
    print(convert_binaire(14), complet_convert_binaire(14, 6), det_nb_bit_parite(4))
    for ligne in mat_gen_hamming("test"):
        print(ligne)
    for ligne in mat_cont_hamming("1234567"):
        print(ligne)

    print("\n===== Ex 9")
    print(trans_permut_list_to_array([2, 4, 3, 1]))
