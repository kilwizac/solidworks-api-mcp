---
type: method
interface: IChamferFeatureData2
member: ISetLoops
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IChamferFeatureData2.ISetLoops

Sets the loops to which a chamfer is applied.

## Signature

```csharp
void ISetLoops(System.Int32 Count, ref Loop LoopList)
```

## Parameters

- `Count` (System.Int32): Number of loops
- `LoopList` (Loop):

  - in-process, unmanaged C++: Pointer to an array of loops of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.IGetLoops`
- `IChamferFeatureData2.Loops`
