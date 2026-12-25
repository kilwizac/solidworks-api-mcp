---
type: property
interface: IDatumTag
member: ForcedShoulder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP4
categories: [dimensions]
readonly: true
---

# IDatumTag.ForcedShoulder

Gets whether this datum tag has a forced shoulder on its leader.

## Signature

```csharp
System.Boolean ForcedShoulder {get;}
```

## Return Value

True if the datum tag has a forced shoulder on its leader, false if not

## Remarks

If a square tag is attached to an edge that is not at a 0° or 90° angle, then the leader will always have a shoulder (bent leader). The user cannot remove the shoulder.

## Availability

SOLIDWORKS 2006 SP4, Revision Number 14.4

## See Also

- `IDatumTag.Shoulder`
