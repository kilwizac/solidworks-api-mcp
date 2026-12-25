---
type: property
interface: IBomFeature
member: KeepReplacedCompOption
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [drawings, features]
readonly: false
---

# IBomFeature.KeepReplacedCompOption

Gets or sets how to replace components when keeping missing items.

## Signature

```csharp
System.Int32 KeepReplacedCompOption {get; set;}
```

## Return Value

Option for replacing components as defined in swKeepReplacedCompOption_e

## Remarks

This property is valid only if IBomFeature::KeepMissingItems is set to true.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [IBomFeature](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBomFeature.html)

## See Also

- `IBomFeature.StrikeoutMissingItems`
