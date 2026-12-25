---
type: property
interface: IMassProperty2
member: PrincipalMomentsOfInertia
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: true
---

# IMassProperty2.PrincipalMomentsOfInertia

Gets the principal moments of inertia.

## Signature

```csharp
System.Object PrincipalMomentsOfInertia {get;}
```

## Return Value

Array of size 3 (see Remarks)

## Remarks

This property returns metric units unless explicitly specified otherwise.

The return value is a 0-based array of doubles:

[ Px, Py, Pz ]

If IMassPropertyOverrideOptions::OverrideMomentsOfInertia is true or IMassProperty2::IncludeHiddenBodiesOrComponents is reset, then call IMassProperty2::Recalculate before using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IMassProperty2 examples.

## See Also

- `IMassPropertyOverrideOptions.SetOverrideMomentsOfInertiaValue`
- `IMassPropertyOverrideOptions.SetOverridePrincipalMomentsOfInertia`
- `IMassProperty2.GetMomentOfInertia`
- `IMassProperty2.PrincipalAxesOfInertia`
- `IMassPropertyOverrideOptions.GetOverridePrincipalMomentsOfInertia`
- `IMassPropertyOverrideOptions.GetOverrideMomentsOfInertiaValue`
