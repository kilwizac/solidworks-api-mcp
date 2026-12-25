---
type: method
interface: IModelDocExtension
member: HasLegacyCThreads
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP2
categories: [core, ui]
---

# IModelDocExtension.HasLegacyCThreads

Gets whether this model has legacy cosmetic threads.

## Signature

```csharp
System.Boolean HasLegacyCThreads()
```

## Return Value

True if the model has legacy cosmetic threads, false if not

## Remarks

If this method returns true, you can call IModelDocExtension::UpgradeLegacyCThreads to upgrade cosmetic thread features to the latest cosmetic thread architecture.

## Availability

SOLIDWORKS 2022 SP02, Revision Number 30.2

## See Also

- `ICThread`
- `IView.GetCThreads`
- `IView.GetFirstCThread`
