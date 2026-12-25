---
type: method
interface: ISMNormalCutFeatureData2
member: DeleteGroupByName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
---

# ISMNormalCutFeatureData2.DeleteGroupByName

Deletes the specified face group.

## Signature

```csharp
System.Boolean DeleteGroupByName(System.String GroupName)
```

## Parameters

- `GroupName` (System.String): Name of face group to delete

## Return Value

True if deletion successful, false if not

## Remarks

Use ISMNormalCutFeatureData2::GetGroupNames to populate GroupName.

You cannot delete a group, if it is the only group that exists.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
