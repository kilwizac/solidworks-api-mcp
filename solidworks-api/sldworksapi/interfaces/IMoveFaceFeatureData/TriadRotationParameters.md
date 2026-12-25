---
type: property
interface: IMoveFaceFeatureData
member: TriadRotationParameters
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
readonly: false
---

# IMoveFaceFeatureData.TriadRotationParameters

Gets or sets the rotation parameters for this Move Face feature.

## Signature

```csharp
System.Object TriadRotationParameters {get; set;}
```

## Return Value

Array of six doubles (see Remarks)

## Remarks

The first three doubles are the X, Y, and Z rotation origin parameters. The remaining three doubles are the X, Y, and Z rotation angle parameters.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Rotate Move Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Move_Face_Feature_Example_VBNET.htm)
- [Rotate Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_MoveFace_Feature_Example_VB.htm)
- [Rotate Move Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Move_Face_Feature_Example_CSharp.htm)

## See Also

- `IMoveFaceFeatureData.IGetTriadRotationParameters`
- `IMoveFaceFeatureData.ISetTriadRotationParameters`
