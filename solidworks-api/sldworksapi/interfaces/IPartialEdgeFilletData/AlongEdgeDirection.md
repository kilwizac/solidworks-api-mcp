---
type: property
interface: IPartialEdgeFilletData
member: AlongEdgeDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
readonly: true
---

# IPartialEdgeFilletData.AlongEdgeDirection

Gets which end of the edge to start the fillet.

## Signature

```csharp
System.Boolean AlongEdgeDirection {get;}
```

## Return Value

True to start the fillet at the start point of the edge, false to start the fillet at the end point of the edge

## Remarks

To modify the starting point of the fillet after creation, you must call IPartialEdgeFilletData::SetPartialFilletParameters.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
