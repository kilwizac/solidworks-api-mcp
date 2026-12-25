---
type: property
interface: IMassProperty2
member: CenterOfMass
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: true
---

# IMassProperty2.CenterOfMass

Gets the center of mass of selected components/bodies.

## Signature

```csharp
System.Object CenterOfMass {get;}
```

## Return Value

Array of three doubles of the x, y, and z coordinates of the center of mass

## Remarks

If IMassPropertyOverrideOptions::OverrideCenterOfMass is true or IMassProperty2::IncludeHiddenBodiesOrComponents is reset, then call IMassProperty2::Recalculate before using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassPropertyOverrideOptions.SetOverrideCenterOfMassValue`
- `IMassPropertyOverrideOptions.GetOverrideCenterOfMassValue`
