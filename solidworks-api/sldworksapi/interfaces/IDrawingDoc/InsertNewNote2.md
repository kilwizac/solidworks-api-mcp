---
type: method
interface: IDrawingDoc
member: InsertNewNote2
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertNewNote2

Creates a new note in this drawing.

## Signature

```csharp
void InsertNewNote2(System.String UpperText, System.String LowerText, System.Boolean NoLeader, System.Boolean BentLeader, System.Int16 ArrowStyle, System.Int16 LeaderSide, System.Double Angle, System.Int16 BalloonStyle, System.Int16 BalloonFit, System.Int16 UpperNoteContent, System.Int16 LowerNoteContent)
```

## Parameters

- `UpperText` (System.String): Upper text string to be put in the note
- `LowerText` (System.String): Unused; pass an empty string
- `NoLeader` (System.Boolean): True does not add a leader line, false does
- `BentLeader` (System.Boolean): True adds a bent leader line, false does not
- `ArrowStyle` (System.Int16): Arrowhead type as defined in swArrowStyle_e
- `LeaderSide` (System.Int16): Leader line side as defined in swLeaderSide_e
- `Angle` (System.Double): Text angle
- `BalloonStyle` (System.Int16): Balloon style type as defined in swBalloonStyle_e
- `BalloonFit` (System.Int16): Balloon fit type as defined in swBalloonFit_e
- `UpperNoteContent` (System.Int16): Unused; set to 0
- `LowerNoteContent` (System.Int16): Unused; set to 0

## Examples

Contact SOLIDWORKS API Support to obtain Insert Note Leader at Sketch Point (VBA, VB.NET, and C#).

## See Also

- `IDrawingDoc.CreateCompoundNote`
- `IDrawingDoc.CreateText2`
- `IDrawingDoc.ICreateCompoundNote`
- `IDrawingDoc.ICreateText2`
- `IDrawingDoc.NewNote`
- `IDrawingDoc.InsertRevisionSymbol`
- `IDrawingDoc.InsertCircularNotePattern`
- `IDrawingDoc.InsertLinearNotePattern`
