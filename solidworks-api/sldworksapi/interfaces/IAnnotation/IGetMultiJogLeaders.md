---
type: method
interface: IAnnotation
member: IGetMultiJogLeaders
returns: MultiJogLeader
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [dimensions]
---

# IAnnotation.IGetMultiJogLeaders

Gets the multi-jog leaders on this annotation.

## Signature

```csharp
MultiJogLeader IGetMultiJogLeaders(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of multi-jog leaders on this annotation

## Return Value

- in-process, unmanaged C++: Pointer to an array of the multi-jog leaders

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IAnnotation::GetMultiJogLeaderCount to get Count.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## See Also

- `IAnnotation.GetMultiJogLeaders`
