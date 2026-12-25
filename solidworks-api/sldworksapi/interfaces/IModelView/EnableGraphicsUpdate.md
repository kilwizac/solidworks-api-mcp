---
type: property
interface: IModelView
member: EnableGraphicsUpdate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [ui]
readonly: false
---

# IModelView.EnableGraphicsUpdate

Gets or sets whether or not to refresh the model view.

## Signature

```csharp
System.Boolean EnableGraphicsUpdate {get; set;}
```

## Return Value

True to refresh the model view, false to not

## Remarks

This property affects whether to refresh the model view during a selection, such as IEntity::Select4 or IFeature::Select2.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3
