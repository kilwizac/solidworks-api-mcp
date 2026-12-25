---
type: method
interface: IDesignTable
member: UpdateModel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP1
categories: [documents]
---

# IDesignTable.UpdateModel

Applies the edits to the design table to the model.

## Signature

```csharp
System.Boolean UpdateModel()
```

## Return Value

True if the model is updated successfully, false if it was not

## Remarks

This method is a simplified version of IDesignTable::UpdateTable.

## Availability

SOLIDWORKS 2000 SP01, Revision Number 8.1

## See Also

- `IDesignTable.EditFeature`
- `IDesignTable.EditTable2`
- `IDesignTable.IsActive`
- `IDesignTable.UpdateFeature`
- `IDesignTable.Updatable`
- `IDesignTable.LinkToFile`
