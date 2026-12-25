---
type: property
interface: IDesignTable
member: AutoAddNewConfigs
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [documents]
readonly: false
---

# IDesignTable.AutoAddNewConfigs

Gets or sets whether to automatically add rows or columns to the design table when new configurations are added to the model.

## Signature

```csharp
System.Boolean AutoAddNewConfigs {get; set;}
```

## Return Value

True to automatically add rows or columns, false to not

## Remarks

You must call:
- IDesignTable::EditFeature before setting this property.
- IDesignTable::UpdateFeature after setting this property.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## See Also

- `IDesignTable.AddRow`
- `IDesignTable.AutoAddNewParams`
- `IDesignTable.GetColumnCount`
- `IDesignTable.GetRowCount`
- `IDesignTable.GetStartColumnNumber`
- `IDesignTable.GetStartRowNumber`
- `IDesignTable.GetTotalColumnCount`
- `IDesignTable.GetTotalRowCount`
- `IDesignTable.GetVisibleColumnCount`
- `IDesignTable.GetVisibleLeftColumnNumber`
- `IDesignTable.GetVisibleRowCount`
- `IDesignTable.GetVisibleTopRowNumber`
- `IDesignTable.ColumnHidden`
- `IDesignTable.RowHidden`
