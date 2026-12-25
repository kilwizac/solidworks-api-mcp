---
type: method
interface: IModeler
member: CreateSheetFromSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IModeler.CreateSheetFromSurface

Creates a sheet (surface) body from a surface.

## Signature

```csharp
System.Object CreateSheetFromSurface(System.Object SurfaceIn, System.Object UvRange)
```

## Parameters

- `SurfaceIn` (System.Object): Surface from which you want to create this sheet body
- `UvRange` (System.Object): Array of UV values for this surface

## Return Value

Newly created body

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## See Also

- `IModeler.CreateSheetFromFaces`
- `IModeler.ICreateSheetFromFaces`
- `IModeler.ICreateSheetFromSurface2`
- `ISurface.CreateTrimmedSheet`
