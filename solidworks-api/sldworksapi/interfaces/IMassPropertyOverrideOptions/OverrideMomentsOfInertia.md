---
type: property
interface: IMassPropertyOverrideOptions
member: OverrideMomentsOfInertia
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# IMassPropertyOverrideOptions.OverrideMomentsOfInertia

Gets or sets whether to override the calculated moments of inertia for the model currently being edited.

## Signature

```csharp
System.Boolean OverrideMomentsOfInertia {get; set;}
```

## Return Value

True to override the calculated moments of inertia, false to not

## Remarks

After setting this property to true, call:
- IMassPropertyOverrideOptions::SetOverrideMomentsOfInertiaValue

- IMassPropertyOverrideOptions::SetOverridePrincipalAxesOrientation

- IMassPropertyOverrideOptions::SetOverridePrincipalMomentsOfInertia

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IMassProperty2 examples.

## See Also

- `IMassProperty2.GetMomentOfInertia`
- `IMassProperty2.PrincipalAxesOfInertia`
- `IMassProperty2.PrincipalMomentsOfInertia`
- `IMassPropertyOverrideOptions.GetOverrideMomentsOfInertiaValue`
- `IMassPropertyOverrideOptions.GetOverridePrincipalMomentsOfInertia`
- `IMassPropertyOverrideOptions.GetOverridePrincipalAxesOrientation`
