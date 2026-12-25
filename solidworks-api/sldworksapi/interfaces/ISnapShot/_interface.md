---
type: interface
interface: ISnapShot
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# ISnapShot

Allows access to the snapshot of the graphics area of an assembly opened in Large Design Review mode.

## Remarks

To open an assembly in Large Design Review mode:
1. Call ISldWorks::GetOpenDocSpec to create an instance of IDocumentSpecification.
2. Set IDocumentSpecification::ViewOnly to true.
3. Call ISldWorks::OpenDoc7, passing it the instance of IDocumentSpecification.

- or -

Call ISldWorks::OpenDoc6 with the Options parameter set to swOpenDocOptions_e.swOpenDocOptions_ViewOnly.

## Examples

- [Open Assembly in Large Design Review Mode (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VB.htm)
- [Open Assembly in Large Design Review Mode (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VBNET.htm)
- [Open Assembly in Large Design Review Mode (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_CSharp.htm)

## Accessors

- `IModelViewManager.AddSnapShot`
- `IModelViewManager.GetSnapShot`
- `IModelViewManager.GetSnapShots`
