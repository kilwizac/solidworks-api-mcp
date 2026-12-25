---
type: method
interface: IMate2
member: RemoveMisalignment
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IMate2.RemoveMisalignment

Removes the misaligned mate condition of this concentric mate.

## Signature

```csharp
System.Boolean RemoveMisalignment()
```

## Return Value

True if the misaligned mate condition is successfully removed, false if not

## Remarks

After calling this method, one of the concentric mates may be unsolvable.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of IMate2.RemoveMisalignment](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMate2~RemoveMisalignment.html)

## See Also

- `IMate2.ForceMisalignment`
