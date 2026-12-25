---
type: property
interface: IDimension
member: ExtensionLineDirection
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
readonly: false
---

# IDimension.ExtensionLineDirection

Gets or sets the direction of the extension line.

## Signature

```csharp
MathVector ExtensionLineDirection {get; set;}
```

## Return Value

Pointer to the IMathVector object

## Remarks

This method only supports feature dimensions. Additionally, it returns non-0 vector for feature dimensions (IDimension::GetFeatureOwner) and 0 vector for radial and chamfer dimensions.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Extension Line Direction (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Extension_Line_Direction_Example_VB.htm)

## See Also

- `IDimension.DimensionLineDirection`
