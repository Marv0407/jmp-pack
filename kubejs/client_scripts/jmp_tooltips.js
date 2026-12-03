// JMP: Zusatz-Tooltips

ItemEvents.modifyTooltips(jmp => {
    // Etrionic Capacitor: Fehler in Ad Astra 1.16.26 / Common Storage Lib 0.0.10
    jmp.add('ad_astra:etrionic_capacitor', [
        Text.of('§cWarnung: Gestapelte Energie-Items (z. B. Mekanism Energy Cubes)'),
        Text.of('§cim Inventar loesen zusammen mit diesem Gegenstand einen'),
        Text.of('§cCrash-Loop aus. Energie-Items nur einzeln tragen!')
    ])
})
