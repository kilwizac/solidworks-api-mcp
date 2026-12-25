---
type: method
interface: IJoinFeatureData
member: ISetJoinedParts
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, parts]
---

# IJoinFeatureData.ISetJoinedParts

Sets the parts to join.

## Signature

```csharp
void ISetJoinedParts(System.Int32 Count, ref Component2 Parts)
```

## Parameters

- `Count` (System.Int32): Number of parts to join
- `Parts` (Component2):

  - in-process, unmanaged C++: Pointer to an array of joined parts, the IComponent2 objects

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IJoinFeatureData.GetJoinedPartsCount`
- `IJoinFeatureData.IGetJoinedParts`
- `IJoinFeatureData.JoinedParts`
