---
type: property
interface: IRenderMaterial
member: RoundSharpEdges
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [geometry, ui]
readonly: false
---

# IRenderMaterial.RoundSharpEdges

Gets or sets the value by which to round sharp edges when rendering a model using a ray-trace rendering engine.

## Signature

```csharp
System.Double RoundSharpEdges {get; set;}
```

## Return Value

Value by which to round sharp edges

## Remarks

This method:
- is only available when a ray-trace rendering engine is loaded.
- does not change model geometry.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Surface-finish Image Path and File Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_CSharp.htm)
- [Get Surface-finish Image Path and File Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VBNET.htm)
- [Get Surface-finish Image Path and File Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Surface-finish_Image_Path_and_Filename_Example_VB.htm)
