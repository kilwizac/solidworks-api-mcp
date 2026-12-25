---
type: method
interface: IDrawingDoc
member: EditCenterMarkProperties
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.EditCenterMarkProperties

Edits center mark properties.

## Signature

```csharp
void EditCenterMarkProperties(System.Double Angle, System.Double Size, System.Boolean Lines, System.Boolean DocSettings)
```

## Parameters

- `Angle` (System.Double): New angle of the center mark
- `Size` (System.Double): New size of the center mark
- `Lines` (System.Boolean):

  True displays the center mark lines, false displays the plus sign (+) at the circle
  center
- `DocSettings` (System.Boolean): True uses the default settings for this document, false does not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICenterMark`
