---
type: property
interface: IBomFeature
member: StrikeoutMissingItems
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, features]
readonly: false
---

# IBomFeature.StrikeoutMissingItems

Inserts a horizontal line through missing items in this BOM table (also called strike outs).

## Signature

```csharp
System.Boolean StrikeoutMissingItems {get; set;}
```

## Return Value

True to strike out suppressed components, false to not

## Remarks

Missing items are suppressed components.

This property is valid only if IBomFeature::KeepMissingItems is set to true.

## Availability

SOLIDWORKS 2004 SP0 and later

## Examples

- [IBomFeature](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IBomFeature.html)

## See Also

- `IBomFeature.KeepReplacedCompOption`
