---
type: property
interface: IMassPropertyOverrideOptions
member: OverrideCenterOfMass
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# IMassPropertyOverrideOptions.OverrideCenterOfMass

Gets or sets whether to override the calculated center of mass for the model currently being edited.

## Signature

```csharp
System.Boolean OverrideCenterOfMass {get; set;}
```

## Return Value

True to override the calculated center of mass, false to not

## Remarks

After setting this property to true, call IMassPropertyOverrideOptions::SetOverrideCenterOfMassValue.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassProperty2.CenterOfMass`
- `IMassPropertyOverrideOptions.GetOverrideCenterOfMassValue`
