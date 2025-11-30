import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';
import { Character, PotterService } from '../../services/potterService';

@Component({
  selector: 'app-personajes',
  standalone: true,
  templateUrl: './personajes.html'
})
export class Personajes implements OnInit, OnDestroy {

  characters: Character[] = [];
  chart: any;

  @ViewChild('graficoPersonajes') chartRef!: ElementRef<HTMLCanvasElement>;

  constructor(public potterService: PotterService) {}

  ngOnInit(): void {
    this.loadCharacters();
  }

  ngOnDestroy(): void {
    if (this.chart) this.chart.destroy();
  }

  loadCharacters() {
    this.potterService.getCharacters().subscribe({
      next: (data) => {
        this.characters = data;
        this.generarGrafico();
      }
    });
  }
  generarGrafico() {
  if (this.chart) this.chart.destroy();

  const casas = ['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'];

  const conteo = casas.map(casa =>
    casa === 'Sin casa'
      ? this.characters.filter(c => !c.hogwartsHouse).length
      : this.characters.filter(c => c.hogwartsHouse === casa).length
  );

  this.chart = new Chart(this.chartRef.nativeElement, {
    type: 'bar',
    data: {
      labels: casas,
      datasets: [
        {
          label: 'Personajes por casa',
          data: conteo,
          backgroundColor: [
            '#b91c1c', // Gryffindor
            '#065f46', // Slytherin
            '#1e40af', // Ravenclaw
            '#ca8a04', // Hufflepuff
          ],
          borderRadius: 8,
          barThickness: 50
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
          labels: {
            color: '#374151',
            font: {
              size: 16,
              family: 'Inter, sans-serif'
            }
          }
        },
        tooltip: {
          backgroundColor: '#111827',
          titleColor: '#ffffff',
          bodyColor: '#d1d5db',
          padding: 12,
          borderWidth: 0,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#1f2937',
            font: { size: 16 },
            padding: 8
          },
          grid: {
            display: false
          }
        },
        y: {
          ticks: {
            color: '#4b5563',
            font: { size: 14 },
            padding: 6
          },
          grid: {
            color: '#e5e7eb'
          },
          beginAtZero: true
        }
      }
    }
  });
}
}