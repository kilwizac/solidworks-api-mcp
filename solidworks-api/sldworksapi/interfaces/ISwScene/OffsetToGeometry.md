---
type: method
interface: ISwScene
member: OffsetToGeometry
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISwScene.OffsetToGeometry

Resets the floor offset.

## Signature

```csharp
System.Boolean OffsetToGeometry()
```

## Return Value

True if successful, false if not

## Remarks

Calling this method invalidates previous calls to ISwScene::FloorOffset and ISwScene::FloorOffsetDirection.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
