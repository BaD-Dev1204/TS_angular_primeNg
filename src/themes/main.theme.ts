// Import du thème de base Lara
import Lara from '@primeuix/themes/lara';

// Fonction pour créer un thème custom basé sur Lara
import { definePreset } from '@primeuix/themes';

/**
 * MainTheme = design system global de l'application
 * Ici on part de Lara et on peut override les couleurs / styles
 */
export const MainTheme = definePreset(Lara, {

});
