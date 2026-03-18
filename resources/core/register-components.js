function toPascalCase(str) {
    return str
        .replace('.vue', '')
        .split('/')
        .map(s => s.charAt(0).toUpperCase() + s.slice(1))
        .join('')
}

export default function (app) {
    const modules = import.meta.glob(
        '../../Modules/**/resources/js/components/**/*.vue',
        { eager: true }
    )

    Object.entries(modules).forEach(([path, module]) => {
        const cleanPath = path
            .split('../../Modules/')[1]
            .replace('/resources/js/components/', '')

        const name = toPascalCase(cleanPath)

        console.log('Register:', name)

        app.component(name, module.default)
    })
}
