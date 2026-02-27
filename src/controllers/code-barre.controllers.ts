// import * as bwipjs from 'bwip-js';
// import * as fs from 'fs';
// import { Request, Response } from 'express';

// export const generateCodeBarre = async (req: Request, res: Response) => {
//   try {
//     const { code } = req.query;

//     const barcodeText = (code as string) || 'PROD-000012345';

//     bwipjs.toBuffer(
//       {
//         bcid: 'code128',
//         text: barcodeText,
//         scale: 3,
//         height: 10,
//         includetext: true,
//         textxalign: 'center',
//       },
//       (err: any, png: Buffer) => {
//         if (err) {
//           console.error(err);
//           return res.status(500).json({ message: 'Erreur génération code-barres' });
//         }

//         fs.writeFileSync('barcode.png', png);

//         // Retourner directement l'image à Postman
//         res.setHeader('Content-Type', 'image/png');
//         res.send(png);
//       }
//     );
//   } catch (e) {
//     res.status(500).json({ message: 'Erreur serveur' });
//   }
// };


import * as bwipjs from 'bwip-js';
import { Request, Response } from 'express';





export const generateCodeBarre = async (req: Request, res: Response) => {
  const productRef =
    typeof req.query.ref === 'string' ? req.query.ref : 'REF-981';

  bwipjs.toBuffer(
    {
      bcid: 'code128',
      text: productRef,

      // QUALITÉ IMPRIMEUR
      scale: 4,          // largeur (augmente la netteté)
      height: 15,        // hauteur des barres (mm approx)
      paddingwidth: 12,
      paddingheight: 10,

      // TEXTE SOUS LE CODE-BARRES
      includetext: true,
      textxalign: 'center',
      textsize: 12,

      // CONTRASTE
      backgroundcolor: 'FFFFFF',
      barcolor: '000000',
    },
    (err, png) => {
      if (err) {
        return res.status(500).json({ message: 'Erreur génération code-barres' });
      }

      // TELECHARGEMENT DIRECT
      res.setHeader('Content-Type', 'image/png');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${productRef}.png"`
      );

      res.status(200).send(png);
    }
  );
};






// export const generateCodeBarre = async (req: Request, res: Response) => {
//   const facebookUrl =
//     'https://www.facebook.com/profile.php?id=61588160675997';

//   bwipjs.toBuffer(
//     {
//       bcid: 'code128',
//       text: facebookUrl,

//       // Qualité & taille
//       scale: 3,
//       height: 12,

//       // Marges pour centrage visuel
//       paddingwidth: 10,
//       paddingheight: 10,

//       // Texte sous le code-barres
//       includetext: true,
//       textxalign: 'center',

//       // Fond blanc (important pour scan)
//       backgroundcolor: 'FFFFFF',
//     },
//     (err: Error | null, png: Buffer) => {
//       if (err) {
//         console.error(err);
//         return res
//           .status(500)
//           .json({ message: 'Erreur génération code-barres' });
//       }

//       res.setHeader('Content-Type', 'image/png');
//       res.setHeader(
//         'Content-Disposition',
//         'inline; filename="barcode-facebook.png"'
//       );
//       res.status(200).send(png);
//     }
//   );
// };










// export const generateCodeBarre = async (req: Request, res: Response) => {
//   const productRef = 'REF-981';
//   const facebookUrl =
//     'facebook.com/profile.php?id=61588160675997';

//   bwipjs.toBuffer(
//     {
//       bcid: 'code128',
//       // text: productRef,

//       scale: 3,
//       height: 12,

//       paddingwidth: 10,
//       paddingheight: 10,

//       includetext: true,
//       text: productRef,
//       textxalign: 'center',

//       backgroundcolor: 'FFFFFF',
//     },
//     (err, png) => {
//       if (err) {
//         return res.status(500).json({ message: 'Erreur génération code-barres' });
//       }

//       res.setHeader('Content-Type', 'image/png');
//       res.send(png);
//     }
//   );
// };















// export const generateCodeBarre = async (req: Request, res: Response) => {
//   const barcodeText = (req.query.code as string) || 'PROD-000012345';

//   bwipjs.toBuffer(
//     {
//       bcid: 'code128',
//       text: barcodeText,
//       scale: 3,
//       height: 10,
//       includetext: true,
//       textxalign: 'center',
//     },
//     (err: any, png: Buffer) => {
//       if (err) {
//         return res.status(500).json({ message: 'Erreur génération code-barres' });
//       }

//       res.set({
//         'Content-Type': 'image/png',
//         'Content-Disposition': 'inline; filename="barcode.png"',
//       });
//       res.send(png);
//     }
//   );
// };