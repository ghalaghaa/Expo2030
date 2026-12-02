package sa.expo.riyadh.model;

/** Supported site languages. Anything other than "en" falls back to Arabic. */
public enum Lang {
    AR, EN;

    public static Lang of(String code) {
        return "en".equalsIgnoreCase(code) ? EN : AR;
    }

    public String pick(String ar, String en) {
        return this == EN && en != null ? en : ar;
    }
}
