---
type: method
interface: IChamferFeatureData2
member: IGetLoops
returns: Loop
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IChamferFeatureData2.IGetLoops

Gets the loops to which a chamfer is applied.

## Signature

```csharp
Loop IGetLoops(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of loops

## Return Value

- in-process, unmanaged C++: Pointer to an array of loops of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IChamferFeatureData2::LoopCount before calling this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.ISetLoops`
