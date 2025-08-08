import { CubeColor, Algorithm } from '../types';
import { CubeMove } from '../cubeNotation';

const { WHITE: W, RED: R, BLUE: B, ORANGE: O, GREEN: G, YELLOW: Y, UNKNOWN: X } = CubeColor;

// Beginner (layer‑by‑layer) method broken into clear, verifiable steps.
// Each step includes a representative cubeState (3x3 per face) using the same
// face order as your example: top, front, right, back, left, bottom.
// Centers are kept consistent across all states: top=Y, front=G, right=R, back=B, left=O, bottom=W.

export const beginnerMethodAlgorithm: Algorithm = {
  name: 'Layer-by-Layer',
  steps: [
    /* ---------------------- White Cross ---------------------- */
    {
      title: 'White Cross — Find White Edges',
      description:
        'Locate the four white edge pieces (pieces with exactly two colors including white). They may be on any face or the top layer.',
      moves: [],
      tip: 'Edge pieces have two stickers. Don\'t worry about corner pieces yet.',
      cubeState: {
        // scrambled starting state (example) — centers fixed
        top: [
          [B, R, O],
          [G, Y, B],
          [O, G, R]
        ],
        front: [
          [R, G, O],
          [G, G, G],
          [Y, B, W]
        ],
        right: [
          [R, Y, R],
          [R, R, R],
          [O, W, O]
        ],
        back: [
          [O, B, B],
          [B, B, B],
          [G, Y, O]
        ],
        left: [
          [Y, O, G],
          [O, O, O],
          [R, G, Y]
        ],
        bottom: [
          [W, R, W],
          [B, W, Y],
          [W, O, W]
        ]
      }
    },
    {
      title: 'White Cross — Bring Edges to Bottom',
      description:
        'Use basic face turns and the common F R U R\' F\' sequence when appropriate to move white edge pieces to the bottom face (white center).',
      moves: [CubeMove.F, CubeMove.R, CubeMove.U, CubeMove.R_PRIME, CubeMove.F_PRIME],
      tip: 'Apply the sequence from any face that has a white edge in the top or middle layer pointing inwards.',
      cubeState: {
        // after moving some edges down — bottom now has white edge pieces forming a cross (approximate)
        top: [
          [B, R, O],
          [G, Y, B],
          [O, G, R]
        ],
        front: [
          [R, G, O],
          [G, G, G],
          [Y, B, R]
        ],
        right: [
          [R, Y, R],
          [R, R, R],
          [O, W, O]
        ],
        back: [
          [O, B, B],
          [B, B, B],
          [G, Y, O]
        ],
        left: [
          [Y, O, G],
          [O, O, O],
          [R, G, Y]
        ],
        bottom: [
          [G, W, R],
          [W, W, W],
          [B, Y, O]
        ]
      }
    },
    {
      title: 'White Cross — Align Edge Colors',
      description:
        'Rotate the bottom layer (D) until each white edge also matches the adjacent center color on the side faces (front/right/back/left).',
      moves: [CubeMove.D],
      tip: 'Only turn the bottom face to align colors — don\'t disturb the white edges you placed.',
      cubeState: {
        // cross formed; bottom edge stickers match side centers
        top: [
          [B, R, O],
          [G, Y, B],
          [O, G, R]
        ],
        front: [
          [R, G, O],
          [G, G, G],
          [R, B, Y]
        ],
        right: [
          [R, Y, R],
          [R, R, R],
          [W, W, O]
        ],
        back: [
          [O, B, B],
          [B, B, B],
          [G, Y, O]
        ],
        left: [
          [Y, O, G],
          [O, O, O],
          [R, G, W]
        ],
        bottom: [
          [X /*corner*/, W, X /*corner*/],
          [W, W, W],
          [X /*corner*/, W, X /*corner*/]
        ]
      }
    },
    {
      title: 'White Cross — Check Your Progress',
      description: 'You should have the white cross on the bottom and each of the four white edge pieces should match the center color of the side face they touch.',
      moves: [],
      tip: 'If one edge does not match, rotate the bottom face until it does and re-check.',
      cubeState: {
        // ideal bottom-cross state (representative): edges white and matched to side centers
        top: [
          [B, R, O],
          [G, Y, B],
          [O, G, R]
        ],
        front: [
          [R, G, O],
          [G, G, G],
          [G, B, G]
        ],
        right: [
          [R, Y, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [O, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [Y, O, G],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [X, W, X],
          [W, W, W],
          [X, W, X]
        ]
      }
    },

    /* ---------------------- White Corners ---------------------- */
    {
      title: 'White Corners — Locate White Corners',
      description:
        'Find the four corners that contain white. These corner pieces each have three colors; one of those colors is white.',
      moves: [],
      tip: 'Corners sit between three faces — look for the pieces that include white plus two side colors.',
      cubeState: {
        // bottom cross complete from previous step; corners not yet placed
        top: [
          [B, R, O],
          [G, Y, B],
          [O, G, R]
        ],
        front: [
          [R, G, O],
          [G, G, G],
          [G, B, G]
        ],
        right: [
          [R, Y, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [O, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [Y, O, G],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [X, W, X],
          [W, W, W],
          [X, W, X]
        ]
      }
    },
    {
      title: 'White Corners — Insert a Corner (R\' D\' R D)',
      description:
        'Place one white corner at the bottom in the correct position and orientation by using the sequence R\' D\' R D. Repeat that sequence until the corner is oriented correctly (white facing down).',
      moves: [CubeMove.R_PRIME, CubeMove.D_PRIME, CubeMove.R, CubeMove.D],
      tip: 'Do NOT rotate the entire cube while inserting a corner — always bring the corner you want to fix to the front-right-bottom position and repeat the sequence.',
      cubeState: {
        // after inserting one or two corners — bottom gaining white corner stickers
        top: [
          [B, R, O],
          [G, Y, B],
          [O, G, R]
        ],
        front: [
          [R, G, O],
          [G, G, G],
          [G, B, G]
        ],
        right: [
          [R, Y, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [O, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [Y, O, G],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, X],
          [W, W, W],
          [X, W, W]
        ]
      }
    },
    {
      title: 'White Corners — Check Your Progress',
      description: 'All four white corners should now be in place on the bottom face and the side colors of those corners should match the side centers.',
      moves: [],
      tip: 'If a corner is in the right place but twisted, use R\' D\' R D repeatedly to twist it into place while keeping the cube orientation fixed.',
      cubeState: {
        // bottom fully solved (white face) and corners placed — side faces show matching corner stickers
        top: [
          [B, R, O],
          [G, Y, B],
          [O, G, R]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },

    /* ---------------------- Second Layer ---------------------- */
    {
      title: 'Second Layer — Find Misplaced Middle Edges',
      description:
        'Locate edge pieces in the top layer which belong in the middle layer (edges without yellow or white). You will insert these into the middle layer slots.',
      moves: [],
      tip: 'Inspect the four edge slots on the middle layer (between front/right/back/left) — their centers are the target colors.',
      cubeState: {
        // bottom layer solved; top (yellow) scrambled; middle layer not solved
        top: [
          [R, Y, O],
          [Y, Y, R],
          [G, O, B]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [R, B, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [O, R, O]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [G, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [B, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },
    {
      title: 'Second Layer — Insert Right-Slot Edge',
      description:
        'To insert an edge into the right slot (between current front & right centers) use: U R U\' R\' U\' F\' U F. This moves the edge from the top layer into the middle layer without breaking the bottom.',
      moves: [
        CubeMove.U,
        CubeMove.R,
        CubeMove.U_PRIME,
        CubeMove.R_PRIME,
        CubeMove.U_PRIME,
        CubeMove.F_PRIME,
        CubeMove.U,
        CubeMove.F
      ],
      tip: 'Make sure the edge you want to insert is in the top-front position before applying the sequence.',
      cubeState: {
        // after inserting one or two middle edges — middle layer approaching solved
        top: [
          [R, Y, O],
          [Y, Y, R],
          [G, O, B]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, B, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },
    {
      title: 'Second Layer — Check Your Progress',
      description: 'The middle layer should now have all edge pieces matching the side centers (front/right/back/left).',
      moves: [],
      tip: 'If an edge is in the wrong spot, use the insertion algorithm to remove it to the top layer and then re-insert it correctly.',
      cubeState: {
        // ideal second-layer solved — middle rows on each face are uniform
        top: [
          [R, Y, O],
          [Y, Y, R],
          [G, O, B]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },

    /* ---------------------- Yellow Cross ---------------------- */
    {
      title: 'Yellow Cross — Make the Cross on Top',
      description:
        'Form the yellow cross on the top face (Y center) using the algorithm: F R U R\' U\' F\'. You may need to apply it multiple times (from dot to L to line to cross).',
      moves: [CubeMove.F, CubeMove.R, CubeMove.U, CubeMove.R_PRIME, CubeMove.U_PRIME, CubeMove.F_PRIME],
      tip: 'Orient the top so that the pattern is correct for the algorithm (i.e., if you have an L-shape, hold the L in the top-left).',
      cubeState: {
        // before forming cross: top has scattered yellow; after applying algorithm it will form a cross
        top: [
          [R, Y, O],
          [Y, Y, R],
          [G, O, B]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },
    {
      title: 'Yellow Cross — Align Edge Colors',
      description: 'Rotate the top layer (U) until as many of the yellow edge pieces as possible match the centers of the side faces.',
      moves: [CubeMove.U],
      tip: 'You will often get two edges aligned; rotate U to place them correctly before the next step.',
      cubeState: {
        // top cross formed – the four edge stickers on top are yellow; some side-match may be required
        top: [
          [X, Y, X],
          [Y, Y, Y],
          [X, Y, X]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },
    {
      title: 'Yellow Cross — Check Your Progress',
      description: 'You should now have a yellow cross on the top face (center plus four edges yellow). Side colors may still not match — that is fixed next.',
      moves: [],
      tip: 'If you still see an L-shape or line, repeat the F R U R\' U\' F\' sequence until you get a cross.',
      cubeState: {
        top: [
          [X, Y, X],
          [Y, Y, Y],
          [X, Y, X]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },

    /* ---------------------- Position Yellow Edges (Align) ---------------------- */
    {
      title: 'Position Yellow Edges — Match Sides',
      description:
        'Rotate the top layer (U) until the yellow edge stickers match the side centers. In the beginner method you can usually accomplish the full alignment by rotating U only, or by repeating simple sequences when two are already matched.',
      moves: [CubeMove.U],
      tip: 'Aim to have at least two adjacent sides with matching top edges before using the corner-perm algorithm.',
      cubeState: {
        // top cross present and rotated so that some edges match side centers
        top: [
          [X, Y, X],
          [Y, Y, Y],
          [X, Y, X]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },

    /* ---------------------- Position Yellow Corners ---------------------- */
    {
      title: 'Position Yellow Corners — Put Corners in Right Place',
      description:
        'Permute the four top corners so they are in the correct location (but not necessarily correctly oriented) using: U R U\' L\' U R\' U\' L. This cycles three corners.',
      moves: [
        CubeMove.U,
        CubeMove.R,
        CubeMove.U_PRIME,
        CubeMove.L_PRIME,
        CubeMove.U,
        CubeMove.R_PRIME,
        CubeMove.U_PRIME,
        CubeMove.L
      ],
      tip: 'If only one corner is in the right place, hold it at the front-right and apply the algorithm until the others fall into place.',
      cubeState: {
        // corners in their correct positions but possibly twisted
        top: [
          [X, Y, X],
          [Y, Y, Y],
          [X, Y, X]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },
    {
      title: 'Orient Yellow Corners — Twist Corners into Place',
      description:
        'Twist each top corner until the yellow sticker is on top using the algorithm R\' D\' R D repeated on a corner until it is oriented, then rotate U to the next corner and repeat.',
      moves: [
        CubeMove.R_PRIME,
        CubeMove.D_PRIME,
        CubeMove.R,
        CubeMove.D
      ],
      tip: 'Keep the cube fixed while twisting a corner. After a corner is oriented, rotate only the top layer to move the next unsolved corner into position.',
      cubeState: {
        // after orienting corners — top face turned all yellow
        top: [
          [Y, Y, Y],
          [Y, Y, Y],
          [Y, Y, Y]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    },

    {
      title: 'Final Check — Fully Solved Cube',
      description: 'All faces should now be single-colored with centers matching each face: top=Y, bottom=W, front=G, right=R, back=B, left=O.',
      moves: [],
      tip: 'If something still looks off, retrace the last few steps or check for any accidental whole‑cube rotations that might have changed your orientation.',
      cubeState: {
        top: [
          [Y, Y, Y],
          [Y, Y, Y],
          [Y, Y, Y]
        ],
        front: [
          [G, G, G],
          [G, G, G],
          [G, G, G]
        ],
        right: [
          [R, R, R],
          [R, R, R],
          [R, R, R]
        ],
        back: [
          [B, B, B],
          [B, B, B],
          [B, B, B]
        ],
        left: [
          [O, O, O],
          [O, O, O],
          [O, O, O]
        ],
        bottom: [
          [W, W, W],
          [W, W, W],
          [W, W, W]
        ]
      }
    }
  ]
};

export default beginnerMethodAlgorithm;
