---
type: method
interface: IModelDoc2
member: IInsertBOMBalloon2
returns: Note
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IInsertBOMBalloon2

Obsolete. Superseded by IModelDocExtension::InsertBOMBalloon.

## Signature

```csharp
Note IInsertBOMBalloon2(System.Int32 Style, System.Int32 Size, System.Int32 UpperTextStyle, System.String UpperText, System.Int32 LowerTextStyle, System.String LowerText)
```

## Parameters

- `Style` (System.Int32): Balloon style as defined in swBalloonStyle_e
- `Size` (System.Int32): Balloon size as defined in swBalloonFit_e
- `UpperTextStyle` (System.Int32): Text style for the upper text of the balloon as defined in swBalloonTextContent_e
- `UpperText` (System.String): Text string to be placed in the upper text of the balloon
- `LowerTextStyle` (System.Int32): Text style for the lower text of the balloon as defined in swBalloonTextContent_e
- `LowerText` (System.String): Text string to be placed in the lower text of the balloon

## Return Value

Newly created note

## Remarks

The selected object can be an edge, silhouette, face, or vertex.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertBOMBalloon2`
