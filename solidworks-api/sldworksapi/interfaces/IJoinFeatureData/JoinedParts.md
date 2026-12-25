---
type: property
interface: IJoinFeatureData
member: JoinedParts
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, parts]
readonly: false
---

# IJoinFeatureData.JoinedParts

Gets and sets the parts to join.

## Signature

```csharp
System.Object JoinedParts {get; set;}
```

## Return Value

Array of joined parts, the IComponent2 objects

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IJoinFeatureData.GetJoinedPartsCount`
- `IJoinFeatureData.IGetJoinedParts`
- `IJoinFeatureData.ISetJoinedParts`
