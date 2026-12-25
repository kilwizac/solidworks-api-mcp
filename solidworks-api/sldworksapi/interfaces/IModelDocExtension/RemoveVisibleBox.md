---
type: method
interface: IModelDocExtension
member: RemoveVisibleBox
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, ui]
---

# IModelDocExtension.RemoveVisibleBox

Removes the visible bounding box set by IModelDocExtension::SetVisibleBox and resets the size of the bounding box to the size calculated by SOLIDWORKS for a part or an assembly.

## Signature

```csharp
void RemoveVisibleBox()
```

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Set Visible Bounding Box for Zoom to Fit (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Visible_Bounding_Box_for_Zoom_to_Fit_Example_CSharp.htm)
- [Set Visible Bounding Box for Zoom to Fit (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Visible_Bounding_Box_for_Zoom_to_Fit_Example_VBNET.htm)
- [Set Visible Bounding Box for Zoom to Fit (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Visible_Bounding_Box_for_Zoom_to_Fit_Example_VB.htm)

## See Also

- `IModelDocExtension.GetVisibleBox`
