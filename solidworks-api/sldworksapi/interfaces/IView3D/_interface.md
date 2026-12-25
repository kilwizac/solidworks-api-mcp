---
type: interface
interface: IView3D
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [drawings, ui]
---

# IView3D

Allows access to a 3D View of a part or assembly.

## Remarks

This interface supports SOLIDWORKS Model Based Definition (MBD), which is an integrated drawingless manufacturing solution for SOLIDWORKS. Use ISldWorks::LoadAddIn to load the MBD add-in.

See the SOLIDWORKS Help for details about MBD.

## Availability

Listed as new in SOLIDWORKS 2015 SP0 by the release notes.

## Examples

- [Capture 3D View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_VB.htm)
- [Capture 3D View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_VBNET.htm)
- [Capture 3D View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Capture_3DView_Example_CSharp.htm)

## See Also

- `IModelDocExtension.Get3DViewCount`
- `IModelDocExtension.Get3DViewNames`
- `IModelDocExtension.Refresh3DViews`
- `IMBD3DPdfData`

## Accessors

- `IModelDocExtension.Capture3DView`
- `IModelDocExtension.Get3DView`
- `IModelDocExtension.Get3DViews`
