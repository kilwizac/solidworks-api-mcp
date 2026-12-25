---
type: property
interface: IBomFeature
member: KeepMissingItems
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, features]
readonly: false
---

# IBomFeature.KeepMissingItems

Gets and sets the Keep Missing Items option for this BOM feature.

## Signature

```csharp
System.Boolean KeepMissingItems {get; set;}
```

## Return Value

True to keep suppressed components, false to not

## Remarks

Missing items are suppressed components.

## Availability

SOLIDWORKS 2004 SP0 and later

## Examples

- [IBomFeature](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IBomFeature.html)

## See Also

- `IBomFeature.StrikeoutMissingItems`
- `IBomFeature.KeepReplacedCompOption`
