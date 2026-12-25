---
type: property
interface: IMassProperty2
member: Mass
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: true
---

# IMassProperty2.Mass

Gets the mass of selected components/bodies.

## Signature

```csharp
System.Double Mass {get;}
```

## Return Value

Mass

## Remarks

If IMassPropertyOverrideOptions::OverrideMass is true or IMassProperty2::IncludeHiddenBodiesOrComponents is reset, then call IMassProperty2::Recalculate before using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IMassProperty2 examples.

## See Also

- `IMassPropertyOverrideOptions.SetOverrideMassValue`
- `IMassPropertyOverrideOptions.GetOverrideMassValue`
