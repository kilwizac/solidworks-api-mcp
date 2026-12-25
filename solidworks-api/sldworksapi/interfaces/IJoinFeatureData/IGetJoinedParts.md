---
type: method
interface: IJoinFeatureData
member: IGetJoinedParts
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, parts]
---

# IJoinFeatureData.IGetJoinedParts

Gets the joined parts.

## Signature

```csharp
Component2 IGetJoinedParts(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of joined parts

## Return Value

- in-process, unmanaged C++: Pointer to an array of joined parts, the IComponent2 objects

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IJoinFeatureData::GetJoinedPartsCount before calling this method to determine Count.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IJoinFeatureData.ISetJoinedParts`
- `IJoinFeatureData.JoinedParts`
