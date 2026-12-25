---
type: property
interface: IMassPropertyOverrideOptions
member: OverrideMass
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# IMassPropertyOverrideOptions.OverrideMass

Gets or sets whether to override the calculated mass value for the model currently being edited.

## Signature

```csharp
System.Boolean OverrideMass {get; set;}
```

## Return Value

True to override the calculated mass value, false to not

## Remarks

After setting this property to true, call IMassPropertyOverrideOptions::SetOverrideMassValue.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMassProperty2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMassProperty2.html)

## See Also

- `IMassProperty2.Mass`
- `IMassPropertyOverrideOptions.GetOverrideMassValue`
