---
type: property
interface: IMoveCopyBodyFeatureData
member: Copy
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.Copy

Gets or sets whether to copy the selected bodies.

## Signature

```csharp
System.Boolean Copy {get; set;}
```

## Return Value

True to copy the selected bodies, false to not

## Remarks

To get or set the number of copies of the selected bodies to create, call IMoveCopyBodyFeatureData::NumberOfCopies.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
