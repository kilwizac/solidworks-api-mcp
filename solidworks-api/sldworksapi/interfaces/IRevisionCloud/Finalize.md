---
type: method
interface: IRevisionCloud
member: Finalize
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions]
---

# IRevisionCloud.Finalize

Finalizes the creation of this revision cloud annotation.

## Signature

```csharp
System.Boolean Finalize()
```

## Return Value

True if this revision cloud was successfully finalized, false if not

## Remarks

You must call this method after all revision cloud path points have been added to the annotation. After finalizing the revision cloud annotation, no new points can be added to the cloud path. The positions of existing cloud path points can be modified at any time.

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [IRevisionCloud](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IRevisionCloud.html)
