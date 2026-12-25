---
type: property
interface: IMate2
member: MaximumVariation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
readonly: true
---

# IMate2.MaximumVariation

Gets the maximum variation, in meters or radians, for the dimension of this distance or angle mate.

## Signature

```csharp
System.Double MaximumVariation {get;}
```

## Return Value

Maximum variation for the dimension of this mate

## Remarks

This property is valid only for IMate2::Type:
- swMateType_e.swMateANGLE

- or -

- swMateType_e.swMateDISTANCE

For distance and angle mates:

Maximum_variation = maximum_value - dimension_value

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Edit Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VB.htm)
- [Get Mate Definition (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Definition_Example_VB.htm)

## See Also

- `IMate2.DisplayDimension2`
- `IMate2.MinimumVariation`
