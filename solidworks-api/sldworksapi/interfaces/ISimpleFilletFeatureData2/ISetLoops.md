---
type: method
interface: ISimpleFilletFeatureData2
member: ISetLoops
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.ISetLoops

Sets the loops on which to put a simple radius fillet.

## Signature

```csharp
void ISetLoops(System.Int32 Count, ref Loop2 LoopList)
```

## Parameters

- `Count` (System.Int32): Number of loops
- `LoopList` (Loop2):

  - in-process, unmanaged C++: Pointer to an array of loops of size Count
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.GetLoopCount`
- `ISimpleFilletFeatureData2.IGetLoops`
- `ISimpleFilletFeatureData2.Loops`
