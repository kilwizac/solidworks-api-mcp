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

SOLIDWORKS 2004 FCS, Revision number 12

## Examples

See IBomFeature examples.

## See Also

- `IBomFeature.StrikeoutMissingItems`
- `IBomFeature.KeepReplacedCompOption`
