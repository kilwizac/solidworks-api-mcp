---
type: method
interface: ISimpleFilletFeatureData2
member: GetLoopCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.GetLoopCount

Gets the number of loops on which to create a single radius fillet.

## Signature

```csharp
System.Int32 GetLoopCount()
```

## Return Value

Number of loops

## Remarks

Call this method before calling ISimpleFilletFeatureData2::IGetLoops to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.ISetLoops`
- `ISimpleFilletFeatureData2.Loops`
