---
type: method
interface: IMassPropertyOverrideOptions
member: SetOverrideMassValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassPropertyOverrideOptions.SetOverrideMassValue

Overrides the calculated mass of the model currently being edited.

## Signature

```csharp
System.Boolean SetOverrideMassValue(System.Double Value)
```

## Parameters

- `Value` (System.Double): New mass value

## Return Value

True if the mass is successfully overridden, false if not

## Remarks

This method is valid only if IMassPropertyOverrideOptions::OverrideMass is set to true.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMassProperty2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMassProperty2.html)

## See Also

- `IMassProperty2.Mass`
