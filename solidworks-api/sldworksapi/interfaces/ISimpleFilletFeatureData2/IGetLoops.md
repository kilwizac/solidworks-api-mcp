---
type: method
interface: ISimpleFilletFeatureData2
member: IGetLoops
returns: Loop2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.IGetLoops

Gets the loops on which to create a simple radius fillet.

## Signature

```csharp
Loop2 IGetLoops(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of loops

## Return Value

- in-process, unmanaged C++: Pointer to an array of loops of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISimpleFilletFeatureData2::GetLoopCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.ISetLoops`
- `ISimpleFilletFeatureData2.Loops`
