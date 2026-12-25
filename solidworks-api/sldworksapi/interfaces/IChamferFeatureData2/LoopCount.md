---
type: property
interface: IChamferFeatureData2
member: LoopCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: true
---

# IChamferFeatureData2.LoopCount

Gets the number of loops to which a chamfer is applied.

## Signature

```csharp
System.Int32 LoopCount {get;}
```

## Return Value

Number of loops

## Remarks

Call this property before calling IChamferFeatureData2::IGetLoops.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.ISetLoops`
- `IChamferFeatureData2.Loops`
