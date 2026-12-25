---
type: method
interface: IModelDoc2
member: InsertNewNote3
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertNewNote3

Creates a new note.

## Signature

```csharp
void InsertNewNote3(System.String UpperText, System.Boolean NoLeader, System.Boolean BentLeader, System.Int16 ArrowStyle, System.Int16 LeaderSide, System.Double Angle, System.Int16 BalloonStyle, System.Int16 BalloonFit, System.Boolean SmartArrow)
```

## Parameters

- `UpperText` (System.String): Upper-text string to be put in the note
- `NoLeader` (System.Boolean): True for no leaderline, false if not
- `BentLeader` (System.Boolean): True for a bent leaderline, false if not
- `ArrowStyle` (System.Int16): Arrowhead type as defined in swArrowStyle_e
- `LeaderSide` (System.Int16): Leaderline side as defined in swLeaderSide_e
- `Angle` (System.Double): Text angle
- `BalloonStyle` (System.Int16): Balloon style type as defined in swBalloonStyle_e
- `BalloonFit` (System.Int16): Balloon fit type as defined in swBalloonFit_e
- `SmartArrow` (System.Boolean): If true then the arrow style specified in Options > Detailing is used for the arrows, if false then the ArrowStyle argument is used

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.IInsertNote`
- `IModelDoc2.InsertNote`
- `INote`
- `IDrawingDoc.InsertNewNote2`
