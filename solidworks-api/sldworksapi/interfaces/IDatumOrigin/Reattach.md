---
type: method
interface: IDatumOrigin
member: Reattach
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IDatumOrigin.Reattach

Attaches the datum origin to a different entity.

## Signature

```csharp
System.Boolean Reattach()
```

## Return Value

True if the datum origin is attached to a different entity, false if not

## Remarks

This method:
- Lets you manipulate the datum origin. It attaches the datum origin to the currently selected entity.
- Expects that only one entity (vertex, edge, or sketch point) is selected. That selected entity must be in the same view as the original entity to which the datum origin was attached.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
