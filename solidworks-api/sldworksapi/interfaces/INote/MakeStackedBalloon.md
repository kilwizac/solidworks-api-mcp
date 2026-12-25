---
type: method
interface: INote
member: MakeStackedBalloon
returns: void
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# INote.MakeStackedBalloon

Converts this balloon to a stacked balloon.

## Signature

```csharp
void MakeStackedBalloon(System.Object StackedBalloonOptions)
```

## Parameters

- `StackedBalloonOptions` (System.Object): IStackedBalloonOptions

## Remarks

Before calling this method, use IModelDocExtension::SelectByID2 to select the entity to add to the balloon stack.

After calling this method to convert the balloon to a stacked balloon, add more balloons by calling:
1. INote::GetBalloonStack
2. IBalloonStack::AddTo

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `IModelDocExtension.InsertStackedBalloon2`
- `INote.GetBalloonOptions`
