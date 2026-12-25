---
type: property
interface: IPMIGtolBoxData
member: MaterialModifier
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolBoxData.MaterialModifier

Gets the material condition for this PMI Gtol frame box.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 MaterialModifier {get; set;}
```

## Return Value

Material condition as defined in swMaterialModifier_e (see Remarks)

## Remarks

All material conditions in swMaterialModifier_e are valid except swMaterialModifier_e.swMaterialModifier_Translation.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIGtolBoxData.GetAdditionalSymbols`
