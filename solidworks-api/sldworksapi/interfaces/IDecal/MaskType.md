---
type: property
interface: IDecal
member: MaskType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IDecal.MaskType

Gets or sets the type of mask used with this decal.

## Signature

```csharp
System.Int32 MaskType {get; set;}
```

## Return Value

Type of mask:
- 0 = No mask
- 1 = Image mask file
- 2 = Selective color mask
- 3 = Use decal image alpha channel

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Mask Types of Each Decal (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mask_Types_of_Each_Decal_Example_VB.htm)

## See Also

- `IDecal.GetMaskExcludedColorsCount`
- `IDecal.IGetMaskExcludedColors`
- `IDecal.ISetMaskExcludedColors`
- `IDecal.MaskFilename`
- `IDecal.MaskInvert`
