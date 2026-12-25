---
type: method
interface: IComponent2
member: GetDecalsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [assemblies]
---

# IComponent2.GetDecalsCount

Gets the number of decals applied to this component.

## Signature

```csharp
System.Int32 GetDecalsCount()
```

## Return Value

Number of decals

## Remarks

Call this method before calling IComponent2::IGetDecals to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IComponent2.GetDecals`
