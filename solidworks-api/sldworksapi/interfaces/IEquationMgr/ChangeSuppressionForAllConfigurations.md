---
type: method
interface: IEquationMgr
member: ChangeSuppressionForAllConfigurations
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IEquationMgr.ChangeSuppressionForAllConfigurations

Changes the suppression state of the specified equation in all configurations.

## Signature

```csharp
System.Int32 ChangeSuppressionForAllConfigurations(System.Int32 Index, System.Boolean State)
```

## Parameters

- `Index` (System.Int32): 0-based index of the target equation
- `State` (System.Boolean): True suppresses the equation, false unsuppresses it

## Return Value

Index of the equation; -1 if error or if the equation was created in SOLIDWORKS 2014 or later

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IEquationMgr.ChangeSuppressionForConfiguration`
- `IEquationMgr.GetCount`
- `IEquationMgr.Status`
- `IEquationMgr.Equation`
