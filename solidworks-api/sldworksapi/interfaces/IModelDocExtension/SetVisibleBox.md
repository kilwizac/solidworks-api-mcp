---
type: method
interface: IModelDocExtension
member: SetVisibleBox
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, ui]
---

# IModelDocExtension.SetVisibleBox

Sets the visible bounding box for Zoom to Fit for a part or an assembly.

## Signature

```csharp
void SetVisibleBox(MathPoint UpperLeft, MathPoint LowerRight)
```

## Parameters

- `UpperLeft` (MathPoint): Upper-left point of the visible bounding box
- `LowerRight` (MathPoint): Lower-right point of the visible bounding box

## Remarks

Use:
- IModelDocExtension::GetVisibleBox to get the visible bounding box for a Zoom to Fit operation.
- IModelDocExtension::RemoveVisibleBox to remove the visible bounding box for a Zoom to Fit operation and to return the size of the bounding box to the size calculated by SOLIDWORKS.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Set Visible Bounding Box for Zoom to Fit (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Visible_Bounding_Box_for_Zoom_to_Fit_Example_CSharp.htm)
- [Set Visible Bounding Box for Zoom to Fit (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Visible_Bounding_Box_for_Zoom_to_Fit_Example_VBNET.htm)
- [Set Visible Bounding Box for Zoom to Fit (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Visible_Bounding_Box_for_Zoom_to_Fit_Example_VB.htm)
