---
type: property
interface: IModelDocExtension
member: DisplayTitle
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2020 SP4
categories: [core, ui]
readonly: false
---

# IModelDocExtension.DisplayTitle

Gets and sets this model's title to display in the FeatureManager design tree.

## Signature

```csharp
System.String DisplayTitle {get; set;}
```

## Return Value

Display title; empty string to display the model's file name

## Remarks

This property works like the FeatureManager design tree > RMB > Rename tree item.

To get the display title of lightweight assembly components, use IComponent2::DisplayTitle.

## Availability

SOLIDWORKS 2020 SP4, Revision Number 28.4

## See Also

- `DAssemblyDocEvents_RenameDisplayTitleNotifyEventHandler`
- `DDrawingDocEvents_RenameDisplayTitleNotifyEventHandler`
- `DPartDocEvents_RenameDisplayTitleNotifyEventHandler`
